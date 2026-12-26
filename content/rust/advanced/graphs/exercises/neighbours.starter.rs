use std::io;

fn main() {
    let routes: usize = read_line().parse().unwrap();
    for _ in 0..routes {
        let line = read_line();
        println!("Route: {}", line);
    }
    let port = read_line();
    println!("Neighbours of {}:", port);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
