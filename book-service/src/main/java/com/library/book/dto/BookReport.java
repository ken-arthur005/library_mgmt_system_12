package com.library.book.dto;

public class BookReport {
    private final String bookId;
    private final String title;
    private final String author;
    private final String isbn;
    private final String category;
    private final long borrowed;
    private final long overdue;
    private final long total;

    public BookReport(String bookId, String title, String author, String isbn, String category,
                      long borrowed, long overdue, long total) {
        this.bookId = bookId;
        this.title = title;
        this.author = author;
        this.isbn = isbn;
        this.category = category;
        this.borrowed = borrowed;
        this.overdue = overdue;
        this.total = total;
    }

    public String getBookId() {
        return bookId;
    }

    public String getTitle() {
        return title;
    }

    public String getAuthor() {
        return author;
    }

    public String getIsbn() {
        return isbn;
    }

    public String getCategory() {
        return category;
    }

    public long getBorrowed() {
        return borrowed;
    }

    public long getOverdue() {
        return overdue;
    }

    public long getTotal() {
        return total;
    }
}
