trait Report {
    fn summary(&self) -> String;
}

struct Weather {
    wind: u32,
}

fn print_board(item: &impl Report) {
    println!("Board: {}", item.summary());
}

fn main() {
    let today = Weather { wind: 22 };
    println!("{}", today.wind);
    print_board(&today);
}
