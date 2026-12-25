fn main() {
    let passengers = 80;
    {
        let cars = 12;
        println!("{} passengers, {} cars", passengers, cars);
    }
    println!("{} passengers", passengers);
}
