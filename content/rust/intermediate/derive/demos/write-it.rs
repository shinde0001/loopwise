struct Fare {
    cents: u32,
    child: bool,
}

fn main() {
    let adult = Fare { cents: 450, child: false };
    println!("{} {}", adult.cents, adult.child);
}
