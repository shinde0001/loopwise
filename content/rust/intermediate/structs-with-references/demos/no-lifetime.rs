struct Departure {
    time: &str,
    port: &str,
}

fn main() {
    let line = String::from("08:15,Ash Bay");
    let (time, port) = line.split_once(',').unwrap();
    let d = Departure { time, port };
    println!("{} {}", d.time, d.port);
}
