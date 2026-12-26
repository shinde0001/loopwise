fn departures(first: u32, last: u32, every: u32) -> impl Iterator<Item = u32> {
    (0..).map(move |k| first + k * every).take_while(move |t| *t <= last)
}

fn main() {
    let times: Vec<u32> = departures(480, 600, 45).collect();
    println!("{:?}", times);
}
