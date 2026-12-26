// file: main.rs
use std::fs;
use std::io::ErrorKind;

fn main() {
    for name in ["monday.txt", "friday.txt"] {
        match fs::read_to_string(name) {
            Ok(text) => println!("{}: {} lines", name, text.lines().count()),
            Err(e) if e.kind() == ErrorKind::NotFound => println!("{}: no such file yet", name),
            Err(e) => println!("{}: {}", name, e),
        }
    }
}
# file: monday.txt
Swan,Ash Bay,3
Heron,Old Mill,2
