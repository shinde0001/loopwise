use std::io;

fn main() {
    let line = read_line();
    let mut trips: Vec<u32> = Vec::new();
    for word in line.split_whitespace() {
        trips.push(word.parse().unwrap());
    }
    for p in &trips {
        println!("{}", p);
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
