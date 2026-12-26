use std::io;

struct Departures {
    minute: u32,
    end: u32,
}

impl Iterator for Departures {
    type Item = String;

    fn next(&mut self) -> Option<String> {
        None
    }
}

fn main() {
    let first: u32 = read_line().parse().unwrap();
    let last: u32 = read_line().parse().unwrap();
    let departures = Departures { minute: first * 60, end: last * 60 };
    let mut count = 0;
    for time in departures {
        println!("{}", time);
        count += 1;
    }
    println!("{} departures", count);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
