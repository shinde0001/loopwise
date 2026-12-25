enum Ticket {
    Single,
    Group(u32),
}

fn fare(t: &Ticket) -> u32 {
    match t {
        Ticket::Single => 450,
        Ticket::Group(people) => people * 400,
    }
}

fn main() {
    println!("{}", fare(&Ticket::Single));
    println!("{}", fare(&Ticket::Group(5)));
}
