use std::io;

#[derive(Clone, Copy)]
struct Fare {
    cents: u32,
}

fn with_card(fare: Fare) -> Fare {
    Fare { cents: fare.cents * 9 / 10 }
}

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let cents: u32 = line.trim().parse().unwrap();
    let adult = Fare { cents };
    let card = with_card(adult);
    println!("Adult: {}, with card: {}", adult.cents, card.cents);
}
