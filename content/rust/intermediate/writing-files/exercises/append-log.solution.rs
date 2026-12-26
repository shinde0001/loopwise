// file: main.rs
use std::fs::{self, OpenOptions};
use std::io::{self, Write};

fn add_to_log(event: &str) -> io::Result<()> {
    let mut log = OpenOptions::new().append(true).open("log.txt")?;
    writeln!(log, "{}", event)?;
    Ok(())
}

fn main() {
    let count: u32 = read_line().parse().unwrap();
    for _ in 0..count {
        let event = read_line();
        if let Err(e) = add_to_log(&event) {
            println!("Not logged: {}", e);
        }
    }
    print!("{}", fs::read_to_string("log.txt").unwrap());
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
# file: log.txt
06:10 Swan left North Pier
06:40 Swan reached Ash Bay
