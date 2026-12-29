use std::io::{BufRead, Cursor};

fn main() {
    let text = "1,North Pier,3\n1,Ash Bay,2\n2,Reed Point,5\n";
    let reader = Cursor::new(text);
    for line in reader.lines() {
        let line = line.unwrap();
        println!("[{}] {} characters", line, line.len());
    }
}
