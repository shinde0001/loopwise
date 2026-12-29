use std::io::{BufReader, Cursor};

fn main() {
    let reader = BufReader::new(Cursor::new("one\ntwo\n"));
    println!("default buffer: {} bytes", reader.capacity());
    let small = BufReader::with_capacity(16, Cursor::new("one\ntwo\n"));
    println!("small buffer: {} bytes", small.capacity());
}
