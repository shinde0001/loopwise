struct Departure {
    time: String,
    port: String,
}

fn main() {
    let line = String::from("08:15,Ash Bay");
    let (time, port) = line.split_once(',').unwrap();
    let d = Departure { time: time.to_string(), port: port.to_string() };
    println!("{} {}", d.time, d.port);
}
