#[derive(Debug, PartialEq, Eq, PartialOrd, Ord)]
enum Wind {
    Calm,
    Fresh,
    Gale,
}

fn main() {
    let today = Wind::Fresh;
    println!("{}", today > Wind::Calm);
    println!("{}", today >= Wind::Gale);
    let mut week = vec![Wind::Gale, Wind::Calm, Wind::Fresh, Wind::Calm];
    week.sort();
    println!("{:?}", week);
}
