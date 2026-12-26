struct Delay {
    minutes: u32,
}

fn main() {
    let fare = Box::new(450);
    println!("{}", *fare + 50);
    let late = Box::new(Delay { minutes: 15 });
    println!("{} minutes", late.minutes);
}
