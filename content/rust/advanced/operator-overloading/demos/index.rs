use std::ops::Index;

struct Route {
    stops: Vec<String>,
}

impl Index<usize> for Route {
    type Output = String;

    fn index(&self, i: usize) -> &String {
        &self.stops[i]
    }
}

fn main() {
    let route = Route { stops: vec![String::from("North Pier"), String::from("Ash Bay")] };
    println!("{} then {}", route[0], route[1]);
}
