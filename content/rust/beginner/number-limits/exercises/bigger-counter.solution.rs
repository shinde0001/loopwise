use std::io;

fn main() {
    let mut so_far = String::new();
    io::stdin().read_line(&mut so_far).expect("could not read");
    let mut group = String::new();
    io::stdin().read_line(&mut group).expect("could not read");
    let so_far: u32 = so_far.trim().parse().expect("not a whole number");
    let group: u32 = group.trim().parse().expect("not a whole number");
    println!("Passengers today: {}", so_far + group);
}
