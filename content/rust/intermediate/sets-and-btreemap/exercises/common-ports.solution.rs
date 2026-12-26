use std::collections::BTreeSet;
use std::io;

fn main() {
    let first = read_line();
    let second = read_line();
    let heron = ports(&first);
    let swan = ports(&second);
    let mut both: Vec<&str> = Vec::new();
    for port in heron.intersection(&swan) {
        both.push(*port);
    }
    let mut only_heron: Vec<&str> = Vec::new();
    for port in heron.difference(&swan) {
        only_heron.push(*port);
    }
    let mut only_swan: Vec<&str> = Vec::new();
    for port in swan.difference(&heron) {
        only_swan.push(*port);
    }
    show("Both", &both);
    show("Only Heron", &only_heron);
    show("Only Swan", &only_swan);
}

fn ports(line: &str) -> BTreeSet<&str> {
    let mut set = BTreeSet::new();
    for part in line.split(',') {
        if !part.is_empty() {
            set.insert(part);
        }
    }
    set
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
