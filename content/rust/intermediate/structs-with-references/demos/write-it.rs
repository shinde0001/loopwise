struct Departure<'a> {
    time: &'a str,
    port: &'a str,
}

fn main() {
    let line = String::from("11:00,Stonehaven");
    let (time, port) = line.split_once(',').unwrap();
    let d = Departure { time, port };
    println!("{} at {}", d.port, d.time);
}
