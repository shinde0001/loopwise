use std::io;

fn main() {
    let count: usize = read_line().parse().unwrap();
    let mut total = 0;
    for _ in 0..count {
        let name = read_line();
        let letters = name.len();
        println!("{}: {}", name, letters);
        total += letters;
    }
    println!("Letters: {}", total);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
