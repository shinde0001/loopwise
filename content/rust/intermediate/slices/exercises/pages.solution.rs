use std::io;

fn main() {
    let count: u32 = read_line().parse().unwrap();
    let per_page: usize = read_line().parse().unwrap();
    let mut names: Vec<String> = Vec::new();
    for _ in 0..count {
        names.push(read_line());
    }
    if names.is_empty() || per_page == 0 {
        println!("Nothing to print");
        return;
    }
    let mut page_number = 1;
    for page in names.chunks(per_page) {
        println!("Page {}: {}", page_number, page.join(", "));
        page_number += 1;
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
