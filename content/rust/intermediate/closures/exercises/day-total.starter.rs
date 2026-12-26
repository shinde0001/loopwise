use std::io;

fn main() {
    let total = 0;
    let sold = 0;
    loop {
        let line = read_line();
        if line == "close" {
            break;
        }
        println!("Read: {}", line);
    }
    println!("Sold {} tickets, {} cents", sold, total);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
