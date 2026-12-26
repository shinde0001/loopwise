struct Departure<'a> {
    time: &'a str,
    port: &'a str,
}

fn parse(line: &str) -> Option<Departure<'_>> {
    let (time, port) = line.split_once(',')?;
    Some(Departure { time, port })
}

fn main() {
    let lines = vec![String::from("09:40,Old Mill"), String::from("08:15,Ash Bay"), String::from("22:00,Reed Point")];
    let mut board: Vec<Departure> = Vec::new();
    for l in &lines {
        if let Some(d) = parse(l) {
            board.push(d);
        }
    }
    board.sort_by_key(|d| d.time);
    for d in &board {
        println!("{} {}", d.time, d.port);
    }
}
