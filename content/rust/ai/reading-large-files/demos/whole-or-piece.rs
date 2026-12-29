use std::io::{BufRead, Cursor, Read};

fn main() {
    let text = "1,North Pier,3\n1,Ash Bay,2\n2,Reed Point,5\n3,Stonehaven,1\n";

    let mut whole = String::new();
    Cursor::new(text).read_to_string(&mut whole).unwrap();
    println!("read_to_string holds {} bytes at once", whole.len());

    let mut most = 0;
    for line in Cursor::new(text).lines() {
        let line = line.unwrap();
        most = most.max(line.len() + 1);
    }
    println!("lines() holds at most {} bytes at once", most);
}
