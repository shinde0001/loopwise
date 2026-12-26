// file: main.rs
use std::fs::File;
use std::io::{self, BufRead, BufReader};

fn total_seats<R: BufRead>(reader: R) -> u32 {
    let mut total = 0;
    for line in reader.lines() {
        let line = line.expect("the input should be text");
        let seats: Result<u32, _> = line.trim().parse();
        if let Ok(n) = seats {
            total += n;
        }
    }
    total
}

fn main() {
    println!("From a text: {}", total_seats("3\n4\n".as_bytes()));
    let file = File::open("yesterday.txt").expect("yesterday.txt should be there");
    println!("From a file: {}", total_seats(BufReader::new(file)));
    println!("From the input: {}", total_seats(io::stdin().lock()));
}
# file: yesterday.txt
5
1
