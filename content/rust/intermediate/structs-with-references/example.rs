struct Departure<'a> {
    time: &'a str,
    port: &'a str,
}

impl<'a> Departure<'a> {
    fn board_line(&self) -> String {
        format!("{} {}", self.time, self.port)
    }
}

fn parse(line: &str) -> Option<Departure<'_>> {
    let (time, port) = line.split_once(',')?;
    Some(Departure { time, port })
}

fn main() {
    let timetable = String::from("08:15,Ash Bay\n09:40,Old Mill\nbroken line");
    let mut departures = Vec::new();
    for line in timetable.lines() {
        if let Some(d) = parse(line) {
            departures.push(d);
        }
    }
    for d in &departures {
        println!("{}", d.board_line());
    }
    println!("{} of {} lines", departures.len(), timetable.lines().count());
}
