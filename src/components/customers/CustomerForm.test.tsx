import {act ,render,screen, waitFor} from '@testing-library/react';
import userEvent from '@testing-library/user-event'
import {describe , expect ,it,vi} from 'vitest'
import type {NewCustomer} from '../../types'
import CustomerForm from './CustomerForm';
function setup(){
  const onAddCustomer = vi.fn<(data: NewCustomer) => Promise<void>>().mockResolvedValue()
  const user = userEvent.setup()
  render(<CustomerForm onAddCustomer={onAddCustomer} />)
  return{onAddCustomer,user};

}
async function fillValidForm(user:ReturnType<typeof userEvent.setup>){
  await user.type(screen.getByLabelText('Full name'), 'Wanjiku Kamau ');
  await user.type(screen.getByLabelText('Phone number'), '0712345678');
}
const SubmitButton = () => screen.getByRole('button', { name: /add customer| save customer/i });
describe('CustomerForm', () => {
  it('shows validation messages and does not save when the form is empty',async()=>{
    const {onAddCustomer,user}= setup();
    
    await user.click(SubmitButton());
    expect(screen.getByText('Name is required')).toBeInTheDocument();
    expect(screen.getByText('Phone number is required')).toBeInTheDocument();
    expect(onAddCustomer).not.toHaveBeenCalled();
   });
  });
   it('rejects a phone number that is not kenyan', async ()=>{
    const{onAddCustomer,user}=setup();
    await user.type(screen.getByLabelText('Full name'), 'Wanjiku');
        await user.type(screen.getByLabelText('Phone number'), '12345');
            await user.click(SubmitButton());
                expect(screen.getByText(/valid Kenyan number/i)).toBeInTheDocument();
                    expect(onAddCustomer).not.toHaveBeenCalled();
   });



  
    it('rejects an invalid KRA PIN',async()=>{


                      const {onAddCustomer,user}= setup();
                                            await fillValidForm(user);
          await user.type(screen.getByLabelText('KRA PIN (optional)'), 'B123');

          await user.click(SubmitButton());
              expect(screen.getByText(/valid KRA PIN/i)).toBeInTheDocument();
              expect (onAddCustomer).not.toHaveBeenCalled();
            })
                it('saves a valid customer with a trimmed name,then clears the form',async()=>{
                      const {onAddCustomer,user}= setup();
                            await fillValidForm(user);
                               await user.click(SubmitButton());

  await waitFor (()=>{
   expect (onAddCustomer).toHaveBeenCalledWith({
   name:'Wanjiku Kamau',
   phone: '0712345678',
   email:'',
   kraPin:'',
   });
  });
    await waitFor (()=>{
          expect(screen.getByLabelText('Full name')).toHaveValue('') 
    });
  });
   it('saves the KRA PIN in capital letters',async()=>{
   const {onAddCustomer,user}= setup();
     await fillValidForm(user);
               await user.type(screen.getByLabelText('KRA PIN (optional)'), 'a123456789z');
                                              await user.click(SubmitButton());
                                               await waitFor(()=>{
   expect (onAddCustomer).toHaveBeenCalledWith({
   name:'Wanjiku Kamau',
   phone:'0712345678',
   email:'',
   kraPin:'A123456789Z',
   });
  });
});
  it('disables the button and shows saving... while the save is in progress',async()=>{
    let finish:()=>void=()=>{};
       const onAddCustomer= vi.fn(
        ()=>
          new Promise<void>((resolve) =>{
            finish= resolve;
          })
        );
        const user =userEvent.setup();
        render(<CustomerForm onAddCustomer={onAddCustomer}/>);
             await fillValidForm(user);
           await user.click(SubmitButton());
           const savingButton = await screen.findByRole('button',{name:/saving/i});
           expect(savingButton).toBeDisabled();
           await act (async ()=>{
            finish();});
            expect (await screen.findByRole('button',{name: /add customer|save customer/i})).toBeEnabled();
           });
           it('shows the error and keeps what was typed when saving fails',async()=>{
                   const onAddCustomer= vi
                   .fn<(data:NewCustomer)=>Promise<void>>()
                   .mockRejectedValue(new Error ('Network error.Please try again.'));
                   const user =userEvent.setup();
                   render(<CustomerForm onAddCustomer={onAddCustomer}/>);
                                await fillValidForm(user);
                                           await user.click(SubmitButton());
expect(await screen.findByText('Network error.Please try again.')).toBeInTheDocument();
expect(screen.getByLabelText('Full name')).toHaveValue('Wanjiku Kamau ');
           });
      
          