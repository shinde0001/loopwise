fn second_stop(route: &Vec<&str>) -> Option<usize> {
    let stop = route.get(1)?;
    Some(stop.len())
}

fn main() {
    let long = vec!["North Pier", "Ash Bay", "Old Mill"];
    let short = vec!["Reed Point"];
    println!("{:?} {:?}", second_stop(&long), second_stop(&short));
}
