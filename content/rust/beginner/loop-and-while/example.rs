fn main() {
    let waiting = 300;
    let seats = 120;
    let mut carried = 0;
    let mut trips = 0;
    while carried < waiting {
        carried += seats;
        trips += 1;
        println!("Trip {}: room for {} so far", trips, carried);
    }
    println!("{} trips needed", trips);
}
