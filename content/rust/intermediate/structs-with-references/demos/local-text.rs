struct Departure<'a> {
    time: &'a str,
    port: &'a str,
}

fn read_departure() -> Departure<'static> {
    let line = String::from("08:15,Ash Bay");
    let (time, port) = line.split_once(',').unwrap();
    Departure { time, port }
}

fn main() {
    let d = read_departure();
    println!("{} {}", d.time, d.port);
}
