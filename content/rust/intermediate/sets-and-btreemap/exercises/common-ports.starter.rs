use std::io;

fn main() {
    let first = read_line();
    let second = read_line();
    let heron = ports(&first);
    let swan = ports(&second);
    show("Heron", &heron);
    show("Swan", &swan);
}

fn ports(line: &str) -> Vec<&str> {
    let mut list = Vec::new();
    for part in line.split(',') {
        if !part.is_empty() {
            list.push(part);
        }
    }
    list
}

fn show(label: &str, list: &Vec<&str>) {
    if list.is_empty() {
        println!("{}: none", label);
    } else {
        println!("{}: {}", label, list.join(", "));
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
