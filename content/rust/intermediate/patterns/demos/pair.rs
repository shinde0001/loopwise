fn main() {
    let reading = (32, Some(10));
    println!("wind {}, late {:?}", reading.0, reading.1);
    let (wind, late) = reading;
    println!("{} {:?}", wind, late);
    match reading {
        (0..=24, None) => println!("calm and on time"),
        (0..=24, Some(_)) => println!("calm but late"),
        (_, None) => println!("windy and on time"),
        (_, Some(m)) => println!("windy and {} minutes late", m),
    }
}
