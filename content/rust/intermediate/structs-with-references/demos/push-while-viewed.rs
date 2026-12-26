struct Departure<'a> {
    time: &'a str,
    port: &'a str,
}

fn parse(line: &str) -> Option<Departure<'_>> {
    let (time, port) = line.split_once(',')?;
    Some(Departure { time, port })
}

fn main() {
    let mut lines = vec![String::from("08:15,Ash Bay")];
    let first = parse(&lines[0]).unwrap();
    lines.push(String::from("09:40,Old Mill"));
    println!("{} {}", first.time, first.port);
}
