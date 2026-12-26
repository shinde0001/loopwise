use std::io;

fn main() {
    let line = read_line();
    let mut parts = line.split(',');
    match parts.next() {
        Some(title) => println!("== {} ==", title),
        None => println!("No title"),
    }
    let mut n = 0;
    for trip in parts {
        n += 1;
        println!("{}. {}", n, trip);
    }
    if n == 0 {
        println!("No trips");
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
