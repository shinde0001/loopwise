struct Departure<'a> {
    time: &'a str,
    port: &'a str,
}

fn parse(line: &str) -> Option<Departure<'_>> {
    let (time, port) = line.split_once(',')?;
    Some(Departure { time, port })
}

fn main() {
    let line = String::from("08:15,Ash Bay");
    match parse(&line) {
        Some(d) => println!("{} leaves at {}", d.port, d.time),
        None => println!("Not a departure"),
    }
}
