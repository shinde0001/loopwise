// file: main.rs
use std::fs::File;
use std::io::{self, BufRead, BufReader};

fn count_seats<R: BufRead>(reader: R) -> (u32, u32) {
    let mut seats = 0;
    let mut bad = 0;
    for line in reader.lines() {
        let line = line.expect("the input should be text");
        if line.trim().is_empty() {
            continue;
        }
        let parts: Vec<&str> = line.split(',').map(|p| p.trim()).collect();
        if parts.len() != 3 {
            bad += 1;
            continue;
        }
        let here: Result<u32, _> = parts[2].parse();
        match here {
            Ok(n) => seats += n,
            Err(_) => bad += 1,
        }
    }
    (seats, bad)
}

fn main() {
    let file = File::open("yesterday.txt").expect("yesterday.txt should be there");
    let (yesterday, bad_yesterday) = count_seats(BufReader::new(file));
    println!("Yesterday: {} seats, {} bad lines", yesterday, bad_yesterday);
    let (today, bad_today) = count_seats(io::stdin().lock());
    println!("Today: {} seats, {} bad lines", today, bad_today);
    if today > yesterday {
        println!("{} more than yesterday", today - yesterday);
    } else if today < yesterday {
        println!("{} fewer than yesterday", yesterday - today);
    } else {
        println!("The same as yesterday");
    }
}
# file: yesterday.txt
Swan,Ash Bay,3
Heron,Old Mill,two
Wren,Old Mill,4
