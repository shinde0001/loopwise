// file: main.rs
use std::fs::{self, OpenOptions};
use std::io::Write;

fn main() {
    let mut log = OpenOptions::new().append(true).open("log.txt").unwrap();
    writeln!(log, "Wednesday").unwrap();
    print!("{}", fs::read_to_string("log.txt").unwrap());
}
# file: log.txt
Monday
Tuesday
