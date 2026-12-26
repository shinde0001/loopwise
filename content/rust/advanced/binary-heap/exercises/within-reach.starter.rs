use std::io;

fn main() {
    let routes: usize = read_line().parse().unwrap();
    for _ in 0..routes {
        read_line();
    }
    let wish = read_line();
    let (from, limit) = wish.split_once(',').unwrap();
    println!("From {} within {} min:", from, limit);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
