struct Departure<'a> {
    time: &'a str,
    port: &'a str,
}

fn parse(line: &str) -> Option<Departure<'_>> {
    let (time, port) = line.split_once(',')?;
    Some(Departure { time, port })
}

fn main() {
    let d;
    {
        let line = String::from("08:15,Ash Bay");
        d = parse(&line);
    }
    if let Some(d) = d {
        println!("{} {}", d.time, d.port);
    }
}
