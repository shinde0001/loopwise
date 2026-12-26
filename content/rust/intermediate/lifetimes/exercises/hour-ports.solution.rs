use std::io;

fn ports_in_hour<'a>(lines: &'a [String], hour: &str) -> Vec<&'a str> {
    let prefix = format!("{}:", hour);
    lines
        .iter()
        .filter(|l| l.starts_with(&prefix))
        .map(|l| match l.split_once(' ') {
            Some((_, port)) => port,
            None => "",
        })
        .collect()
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
    let hour = read_line();
    let ports = ports_in_hour(&lines, &hour);
    if ports.is_empty() {
        println!("No departures");
    } else {
        println!("{}", ports.join(", "));
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
