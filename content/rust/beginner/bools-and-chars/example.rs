fn main() {
    let class = 'A';
    let takes_cars = true;
    let route = "North Pier -> Ash Bay -> Old Mill";
    let stops_at_ash_bay = route.contains("Ash Bay");
    let mut sign = String::from("Ferry class ");
    sign.push(class);
    println!("{}", sign);
    println!("Takes cars: {}", takes_cars);
    println!("Stops at Ash Bay: {}", stops_at_ash_bay);
    println!("Class is a letter: {}", class.is_alphabetic());
}
