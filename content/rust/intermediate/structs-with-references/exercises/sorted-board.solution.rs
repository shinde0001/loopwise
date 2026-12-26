use std::io;

struct Departure<'a> {
    time: &'a str,
    port: &'a str,
}

fn parse(line: &str) -> Option<Departure<'_>> {
    let (time, port) = line.split_once(',')?;
    Some(Departure { time, port })
}

fn main() {
    let mut lines = Vec::new();
    loop {
        let line = read_line();
        if line == "end" {
            break;
        }
        lines.push(line);
    }
    let mut board = Vec::new();
    for l in &lines {
        match parse(l) {
            Some(d) => board.push(d),
            None => println!("Bad line: {}", l),
        }
    }
    board.sort_by_key(|d| d.time);
    for d in &board {
        println!("{} {}", d.time, d.port);
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
