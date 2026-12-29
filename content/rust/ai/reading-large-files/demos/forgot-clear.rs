use std::io::{BufRead, Cursor};

fn main() {
    let mut reader = Cursor::new("Ash Bay\nOld Mill\nReed Point\n");
    let mut line = String::new();
    while reader.read_line(&mut line).unwrap() > 0 {
        println!("the String holds {} bytes", line.len());
    }
}
