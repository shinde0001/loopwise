use std::io;

fn main() {
    let mut lines = Vec::new();
    loop {
        let line = read_line();
        if line == "end" {
            break;
        }
        lines.push(line);
    }
    let hour = read_line();
    println!("{} lines, hour {}", lines.len(), hour);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
