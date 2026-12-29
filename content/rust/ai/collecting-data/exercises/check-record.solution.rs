use std::io::{self, BufRead};

const PORTS: [&str; 5] = ["North Pier", "Ash Bay", "Old Mill", "Stonehaven", "Reed Point"];
const PERIODS: [&str; 3] = ["morning", "afternoon", "evening"];

fn check(line: &str) -> Result<(), String> {
    let parts: Vec<&str> = line.split(',').collect();
    if parts.len() != 3 {
        return Err(String::from("wrong number of parts"));
    }
    if !PORTS.contains(&parts[0]) {
        return Err(String::from("unknown port"));
    }
    if !PERIODS.contains(&parts[1]) {
        return Err(String::from("unknown period"));
    }
    match parts[2].parse::<u32>() {
        Ok(n) if n <= 400 => Ok(()),
        _ => Err(String::from("bad passengers")),
    }
}

fn main() {
    let mut good = 0;
    let mut bad = 0;
    for line in io::stdin().lock().lines() {
        match check(&line.unwrap()) {
            Ok(()) => {
                println!("ok");
                good += 1;
            }
            Err(why) => {
                println!("bad: {}", why);
                bad += 1;
            }
        }
    }
    println!("good: {}, bad: {}", good, bad);
}
