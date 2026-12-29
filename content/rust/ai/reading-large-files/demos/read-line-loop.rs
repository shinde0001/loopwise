use std::io::{BufRead, Cursor};

fn main() {
    let mut reader = Cursor::new("Ash Bay\nOld Mill\n\nReed Point");
    let mut line = String::new();
    loop {
        line.clear();
        let n = reader.read_line(&mut line).unwrap();
        if n == 0 {
            println!("end of input");
            break;
        }
        println!("read {} bytes: {:?}", n, line);
    }
}
