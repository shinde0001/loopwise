fn main() {
    let letter = 'R';
    match letter {
        'R' => {
            println!("Rescue boat");
            println!("Call the coast guard");
        }
        _ => println!("Normal ferry"),
    }
}
