struct Boat {
    name: String,
}

struct Port {
    boat: Boat,
}

fn main() {
    let heron = Boat { name: String::from("Heron") };
    let ash_bay = Port { boat: heron };
    let old_mill = Port { boat: heron };
    println!("{} {}", ash_bay.boat.name, old_mill.boat.name);
}
