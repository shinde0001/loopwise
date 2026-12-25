fn main() {
    let wind = 42;
    let order = match wind {
        0..=29 => "Normal crossing",
        30..=49 => "Sail with care",
        50..=150 => "Stay in port",
        _ => "Check the meter",
    };
    println!("{}", order);
}
