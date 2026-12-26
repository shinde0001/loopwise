use std::io;

#[derive(PartialEq, PartialOrd)]
struct Version {
    major: u32,
    minor: u32,
    patch: u32,
}

fn version(text: &str) -> Version {
    let parts: Vec<u32> = text.split('.').map(|p| p.parse().unwrap()).collect();
    Version { major: parts[0], minor: parts[1], patch: parts[2] }
}

fn main() {
    let wanted = version(&read_line());
    let found = version(&read_line());
    println!("{}.{}.{} and {}.{}.{}", wanted.major, wanted.minor, wanted.patch, found.major, found.minor, found.patch);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
