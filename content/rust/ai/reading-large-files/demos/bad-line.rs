use std::io::{BufRead, Cursor};

fn main() {
    let text = "1,Ash Bay,3\n1,Old Mill,x\n2,Reed Point\n2,Stonehaven,4\n";
    let mut tickets = 0;
    let mut skipped = 0;
    for line in Cursor::new(text).lines() {
        let line = line.unwrap();
        let parts: Vec<&str> = line.split(',').collect();
        if parts.len() != 3 {
            skipped += 1;
            continue;
        }
        match parts[2].parse::<u32>() {
            Ok(n) => tickets += n,
            Err(_) => skipped += 1,
        }
    }
    println!("tickets {}, skipped {}", tickets, skipped);
}
