package com.mycompany.admin.desktop.util;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import javax.swing.JFileChooser;
import javax.swing.JOptionPane;
import javax.swing.JTable;
import javax.swing.filechooser.FileNameExtensionFilter;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.CellStyle;
import org.apache.poi.ss.usermodel.Font;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;

/** Exports the currently visible JTable rows and columns to an Excel workbook. */
public final class ExcelTableExporter {
    private ExcelTableExporter() {}

    public static void export(java.awt.Component parent, JTable table, String fileName, String sheetName) {
        JFileChooser chooser = new JFileChooser();
        chooser.setDialogTitle("Ekspor " + sheetName);
        chooser.setFileFilter(new FileNameExtensionFilter("Excel Workbook (*.xlsx)", "xlsx"));
        chooser.setSelectedFile(new File(fileName));
        if (chooser.showSaveDialog(parent) != JFileChooser.APPROVE_OPTION) return;

        File selected = chooser.getSelectedFile();
        String path = selected.getAbsolutePath();
        if (!path.toLowerCase(java.util.Locale.ROOT).endsWith(".xlsx")) {
            selected = new File(path + ".xlsx");
        }
        if (selected.exists()) {
            int overwrite = JOptionPane.showConfirmDialog(parent,
                    "File sudah ada. Timpa file tersebut?", "Konfirmasi", JOptionPane.YES_NO_OPTION);
            if (overwrite != JOptionPane.YES_OPTION) return;
        }

        try (XSSFWorkbook workbook = new XSSFWorkbook();
             FileOutputStream output = new FileOutputStream(selected)) {
            Sheet sheet = workbook.createSheet(sheetName);
            Row header = sheet.createRow(0);
            CellStyle headerStyle = workbook.createCellStyle();
            Font headerFont = workbook.createFont();
            headerFont.setBold(true);
            headerStyle.setFont(headerFont);

            for (int column = 0; column < table.getColumnCount(); column++) {
                Cell cell = header.createCell(column);
                cell.setCellValue(table.getColumnName(column));
                cell.setCellStyle(headerStyle);
            }
            for (int rowIndex = 0; rowIndex < table.getRowCount(); rowIndex++) {
                Row row = sheet.createRow(rowIndex + 1);
                for (int column = 0; column < table.getColumnCount(); column++) {
                    Object value = table.getValueAt(rowIndex, column);
                    row.createCell(column).setCellValue(value == null ? "" : value.toString());
                }
            }
            for (int column = 0; column < table.getColumnCount(); column++) {
                sheet.autoSizeColumn(column);
            }
            sheet.createFreezePane(0, 1);
            workbook.write(output);
            JOptionPane.showMessageDialog(parent, sheetName + " berhasil diekspor.",
                    "Ekspor berhasil", JOptionPane.INFORMATION_MESSAGE);
        } catch (IOException ex) {
            JOptionPane.showMessageDialog(parent, "Gagal mengekspor " + sheetName + ": " + ex.getMessage(),
                    "Ekspor gagal", JOptionPane.ERROR_MESSAGE);
        }
    }
}
