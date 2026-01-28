import Event from './Event'


const Calendar = () => {
    return (

        <div className = "Calendar">
            <table>
                <thead>
                    <tr>
                        <th></th>
                        <th>Sunday</th>
                        <th>Monday</th>
                        <th>Tuesday</th>
                        <th>Wednesday</th>
                        <th>Thursday</th>
                        <th>Friday</th>
                        <th>Saturday</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td className="time">8 am</td>
                        <Event event = 'Starbucks ☕️' color = 'green' location = 'Time Square'/>
                         <td></td>
                         <td></td>
                         <td></td>
                         <td></td>
                         <Event event = 'Breakfast 🍳' color = 'green' location = 'Central Park'/>
                         <td></td>
                    </tr>
                    <tr>
                        <td className="time">9 am</td>
                         <td></td>
                         <td></td>
                         <td></td>
                         <Event event = 'Subway 🚊' color = 'pink' location = 'Grand Central' />
                         <td></td>
                         <td></td>
                         <Event event = 'Statue of liberty 🗽' color = 'blue' location = 'Liberty Park' />
                    </tr>
                    <tr>
                        <td className="time">10 am</td>
                         <td></td>
                         <Event event = 'River Boat Ride🚢' color = 'blue' location = 'Hudson River' />
                         <td></td>
                         <td></td>
                         <td></td>
                         <td></td>
                         <td></td>
                    </tr>
                    <tr>
                        <td className="time">11 am</td>
                         <td></td>
                         <td></td>
                         <td></td>
                         <Event event = 'Pizza 🍕' color = 'green' location = "Mario's" />
                         <td></td>
                         <td></td>
                         <td></td>
                    </tr>
                    <tr>
                        <td className="time">12 pm</td>
                         <td></td>
                         <td></td>
                         <td></td>
                         <td></td>
                         <td></td>
                        <Event event = "Subway 🚊" color = 'pink' location = 'Crossing Station'/>
                         <td></td>
                    </tr>
                    <tr>
                        <td className="time">1 pm</td>
                         <td></td>
                         <td></td>
                         <td></td>
                         <td></td>
                         <td></td>
                         <td></td>
                         <td></td>
                    </tr>
                    <tr>
                        <td className="time">2 pm</td>
                         <td></td>
                         <td></td>
                         <Event event = "Art Institute 🖼️" color = 'blue' location = '111 S Chelsea Ave'/>
                         <td></td>
                         <Event event = "Goat petting" color = 'green' location = '809 Farm St'/>
                         <td></td>
                         <td></td>
                    </tr>
                    <tr>
                        <td className="time">3 pm</td>
                         <Event event = "Yankee's game ⚾️" color = 'blue' location = 'Yankee Stadium' />
                         <td></td>
                         <td></td>
                         <td></td>
                         <Event event = 'Subway 🚊' color = 'pink' location = 'Roosevelt Station'/>
                         <td></td>
                         <td></td>
                    </tr>
                    <tr>
                        <td className="time">4 pm</td>
                         <td></td>
                         <td></td>
                         <Event event = 'Fancy dinner 🎩' color = 'green' location = "Lucali's"/>
                         <td></td>
                         <td></td>
                         <td></td>
                         <td></td>
                    </tr>
                    <tr>
                        <td className="time">5 pm</td>
                         <td></td>
                         <td></td>
                         <td></td>
                         <td></td>
                         <td></td>
                         <Event event = 'Shopping 🛍️' color = 'blue' location = 'Magnificent Mile'/>
                         <td></td>
                    </tr>
                </tbody>
            </table>
        </div>

    
        

    )
}

export default Calendar;
