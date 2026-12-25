use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let start: i32 = line.trim().parse().unwrap();

    let mut n = start;
    while n > 0 {
        println!("{}", n);
        n -= 1;
    }
    println!("Departure!");
}
