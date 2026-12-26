use std::io;

fn main() {
    let count: u32 = read_line().parse().unwrap();
    let per_page: usize = read_line().parse().unwrap();
    let mut names: Vec<String> = Vec::new();
    for _ in 0..count {
        names.push(read_line());
    }
    println!("{} names, {} per page", names.len(), per_page);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
