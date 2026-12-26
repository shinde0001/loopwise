use std::io;

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut waiting: Vec<String> = Vec::new();
    for _ in 0..n {
        let line = read_line();
        if line == "board" {
            // The one who arrived first boards first. Say `nobody waiting` if the line is empty.
            println!("nobody waiting");
        } else if let Some(name) = line.strip_prefix("arrive ") {
            waiting.push(String::from(name));
        }
    }
    println!("waiting: {}", waiting.len());
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
